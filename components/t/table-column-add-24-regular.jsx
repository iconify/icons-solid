import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gwtsi-4mx {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m0 1.999a.5.5 0 0 0-.5.5V17h-2.505a.5.5 0 0 0 0 1h2.506v2.504a.5.5 0 0 0 1 0V18h2.496a.5.5 0 0 0 0-1H18v-2.501a.5.5 0 0 0-.5-.5M14.25 3a2.25 2.25 0 0 1 2.25 2.25v5.826a6.5 6.5 0 0 0-1.5.422V10H9v4h3.024a6.5 6.5 0 0 0-.71 1.5H9v3.25c0 .414.336.75.75.75h1.565a6.4 6.4 0 0 0 .71 1.5H9.75a2.25 2.25 0 0 1-2.25-2.25V5.25A2.25 2.25 0 0 1 9.75 3zm-4.5 1.5a.75.75 0 0 0-.75.75V8.5h6V5.25a.75.75 0 0 0-.75-.75z");
}
</style><path class="gwtsi-4mx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:table-column-add-24-regular"} {...others} />);
}

export default Component;
