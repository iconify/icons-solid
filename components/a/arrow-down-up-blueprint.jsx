import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/ew0f7jbxr.css';
import '../../css/t/t218te2ox.css';
import '../../css/c/cr-cv5bcv.css';
import '../../css/p/p8nxj_bmt.css';
import '../../css/o/og8wcwbgu.css';
import '../../css/f/fohpd0yib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="ew0f7jbxr wm-deco"/><path class="t218te2ox wm-deco"/><path class="cr-cv5bcv wm-k"/><path class="p8nxj_bmt wm-a"/><path class="og8wcwbgu wm-k"/><path class="fohpd0yib wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-down-up-blueprint"} {...others} />);
}

export default Component;
