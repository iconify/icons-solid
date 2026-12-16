import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uwmzfgnfv.css';
import '../../css/o/ouruvjban.css';
import '../../css/g/gr8x26bsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="uwmzfgnfv wm-k"/><path class="ouruvjban wm-a"/><path class="gr8x26bsr wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:maximize"} {...others} />);
}

export default Component;
