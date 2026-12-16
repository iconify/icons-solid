import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/ypjlfpb_i.css';
import '../../css/j/j7mfnnnnm.css';
import '../../css/e/ek03vpbeu.css';
import '../../css/n/noykqsu0m.css';
import '../../css/f/f6h54d5xu.css';
import '../../css/k/kyf1c4qya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k ypjlfpb_i"/><path class="j7mfnnnnm wm-k"/><path class="ek03vpbeu wm-k"/><path class="noykqsu0m wm-a"/><path class="f6h54d5xu wm-a"/><path class="kyf1c4qya wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:a-arrow-up"} {...others} />);
}

export default Component;
