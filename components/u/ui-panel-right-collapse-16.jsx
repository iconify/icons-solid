import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/djbuqyc3u.css';
import '../../css/w/wk8n8abhk.css';

const viewBox = {"width":16,"height":16};
const content = `<path class="djbuqyc3u"/><path clip-rule="evenodd" class="wk8n8abhk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qlementine-icons:ui-panel-right-collapse-16"} {...others} />);
}

export default Component;
