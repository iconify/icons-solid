import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ar8to7b-a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 3h10a1 1 0 0 1 1 1v3.838l3.949 11.846A1.002 1.002 0 0 1 21 21H3a1.002 1.002 0 0 1-.949-1.316L6 7.838V4a1 1 0 0 1 1-1");
}

.cuyn6tgcc {
  fill: currentColor;
}

.wknetuk3u {
  d: path("M10 7h7a1 1 0 0 1 0 2h-1.913l.91 10.917a1 1 0 0 1-.914 1.08a1 1 0 0 1-1.08-.914L13.08 9h-2.16l-.923 11.083c-.046.55-.53.959-1.08.914a1 1 0 0 1-.914-1.08L8.913 9H7a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="ar8to7b-a"/><path class="wknetuk3u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:skirt-bulk-sharp"} {...others} />);
}

export default Component;
