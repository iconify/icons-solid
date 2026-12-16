import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/aoxplkb_u.css';
import '../../css/e/e3c4zkvki.css';
import '../../css/h/hbyf-7zcl.css';
import '../../css/b/brxay0buy.css';
import '../../css/y/yrldl94ch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="aoxplkb_u"/><path class="e3c4zkvki wm-shine"/><path class="hbyf-7zcl wm-k"/><path class="brxay0buy wm-a"/><path class="wm-deco yrldl94ch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:broom"} {...others} />);
}

export default Component;
