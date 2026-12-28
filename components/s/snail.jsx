import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sh2etnj_a.css';
import '../../css/l/lgp76nbtt.css';
import '../../css/f/fde-1-t2d.css';
import '../../css/b/bbyftkjip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sh2etnj_a"/><path class="lgp76nbtt"/><path class="fde-1-t2d"/><path class="bbyftkjip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:snail"} {...others} />);
}

export default Component;
