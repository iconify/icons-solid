import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.o34y8qbnn {
  fill: currentColor;
  d: path("M5.106 3.553A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553L20.618 7H3.382ZM21 9v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9Zm-5.293 8.293l-1.128-1.128a3.5 3.5 0 1 0-1.414 1.414l1.128 1.128a.999.999 0 1 0 1.414-1.414");
}
</style><path class="o34y8qbnn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:package-search-fill-sharp"} {...others} />);
}

export default Component;
