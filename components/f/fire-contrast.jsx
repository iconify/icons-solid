import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c5f5uxb3v.css';
import '../../css/q/q6usuib9f.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="c5f5uxb3v"/><path class="q6usuib9f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:fire-contrast"} {...others} />);
}

export default Component;
