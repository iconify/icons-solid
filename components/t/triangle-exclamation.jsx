import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aui-y0e3t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="aui-y0e3t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:triangle-exclamation"} {...others} />);
}

export default Component;
