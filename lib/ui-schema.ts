import { z } from 'zod';

// Helper to create schemas
const createSchema = <T extends z.ZodRawShape>(type: string, schema: T) => {
  return z.object({
    type: z.literal(type),
    id: z.string().optional(),
    className: z.string().optional(),
    style: z.record(z.string()).optional(),
    children: z.any().optional(),
    ...schema
  });
};

// Helper for components with children
const withChildren = <T extends z.ZodRawShape>(type: string, schema: T) => {
  return z.object({
    type: z.literal(type),
    id: z.string().optional(),
    className: z.string().optional(),
    style: z.record(z.string()).optional(),
    children: z.array(z.any()).optional(),
    ...schema
  });
};

// Text roles
const TextRoleSchema = z.union([
  z.literal('heading'),
  z.literal('subheading'),
  z.literal('paragraph'),
  z.literal('label'),
  z.literal('price'),
]);

// Button variants
const ButtonVariantSchema = z.union([
  z.literal('primary'),
  z.literal('secondary'),
  z.literal('outline'),
]);

// Layout values
const LayoutSchema = z.union([
  z.literal('vertical'),
  z.literal('horizontal'),
  z.literal('grid'),
]);

// Alignment values
const AlignmentSchema = z.union([
  z.literal('left'),
  z.literal('center'),
  z.literal('right'),
]);

// Text component
const TextSchema = createSchema('text', {
  content: z.string(),
  role: TextRoleSchema.optional(),
  align: AlignmentSchema.optional(),
});

// Button component
const ButtonSchema = createSchema('button', {
  text: z.string(),
  variant: ButtonVariantSchema.optional(),
  onClick: z.string().optional(),
});

// Image component
const ImageSchema = createSchema('image', {
  src: z.string(),
  alt: z.string().optional(),
  width: z.number().or(z.string()).optional(),
  height: z.number().or(z.string()).optional(),
});

// Group component
const GroupSchema = withChildren('group', {
  layout: LayoutSchema.optional(),
  gap: z.number().or(z.string()).optional(),
  align: AlignmentSchema.optional(),
  justify: AlignmentSchema.optional(),
  wrap: z.boolean().optional(),
});

// Card component
const CardSchema = withChildren('card', {
  title: z.string().optional(),
  image: z.string().optional(),
  elevation: z.number().min(0).max(24).optional(),
  padding: z.number().or(z.string()).optional(),
});

// Section component
const SectionSchema = withChildren('section', {
  title: z.string().optional(),
  subtitle: z.string().optional(),
  background: z.string().optional(),
  padding: z.number().or(z.string()).optional(),
});

// Generic component schema for unknown types
const UnknownSchema = z.object({
  type: z.string().default('unknown'),
}).passthrough();

// Define component schema with recursive types
const ComponentSchema: z.ZodTypeAny = z.lazy(() => z.union([
  TextSchema,
  ButtonSchema,
  ImageSchema,
  GroupSchema,
  CardSchema,
  SectionSchema,
  UnknownSchema
]));

// Main schema that accepts any valid component or unknown type
const RootSchema = ComponentSchema;

// Normalize any input to a valid component
export function normalizeComponent(data: unknown): any {
  // Handle null/undefined - ignore them completely
  if (data === null || data === undefined) {
    return null; // Return null instead of creating an unknown element
  }

  // Handle primitives
  if (typeof data !== 'object') {
    return { 
      type: 'text',
      content: String(data)
    };
  }

  // Handle arrays
  if (Array.isArray(data)) {
    // Filter out null/undefined and normalize remaining items
    const normalizedChildren = data
      .map(normalizeComponent)
      .filter(item => item !== null);
    
    return normalizedChildren.length > 0 ? {
      type: 'section',
      children: normalizedChildren
    } : null;
  }

  // Handle objects
  const obj = data as any;
  
  // If object is empty or only has undefined/null values, ignore it
  const keys = Object.keys(obj).filter(key => 
    obj[key] !== undefined && obj[key] !== null
  );
  
  if (keys.length === 0) {
    return null; // Ignore empty objects
  }

  // Ensure type exists
  const result = { ...obj };
  if (!result.type || typeof result.type !== 'string') {
    result.type = 'unknown';
  }

  // Normalize children
  if (Array.isArray(result.children)) {
    result.children = result.children
      .map(normalizeComponent)
      .filter(item => item !== null);
  }

  return result;
}

// Type exports
export type TextRole = z.infer<typeof TextRoleSchema>;
export type ButtonVariant = z.infer<typeof ButtonVariantSchema>;
export type Layout = z.infer<typeof LayoutSchema>;
export type Alignment = z.infer<typeof AlignmentSchema>;

export type Text = z.infer<typeof TextSchema>;
export type Button = z.infer<typeof ButtonSchema>;
export type Image = z.infer<typeof ImageSchema>;
export type Group = z.infer<typeof GroupSchema>;
export type Card = z.infer<typeof CardSchema>;
export type Section = z.infer<typeof SectionSchema>;
export type Component = z.infer<typeof ComponentSchema>;
// No more need for separate NestedComponent type
export type NestedComponent = Component;
export type UIRoot = z.infer<typeof RootSchema>;

// Validation function
export function validateUI(data: unknown): UIRoot {
  const normalized = normalizeComponent(data);
  
  // If normalization returns null, create a minimal valid component
  if (normalized === null) {
    return RootSchema.parse({
      type: 'section',
      children: []
    });
  }
  
  return RootSchema.parse(normalized);
}

// Type guard
export function isUIRoot(data: unknown): data is UIRoot {
  return RootSchema.safeParse(data).success;
}