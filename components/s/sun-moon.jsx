import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/l/lma1ifoaz.css';
import '../../css/a/a81pjobil.css';
import '../../css/e/eslybobxv.css';
import '../../css/a/a38u83bdp.css';
import '../../css/t/t794t5dsq.css';
import '../../css/g/gv67b73bs.css';
import '../../css/i/i2d2fqbto.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><circle class="lma1ifoaz wm-shadow"/><circle class="a81pjobil wm-shadow"/><path class="eslybobxv wm-a"/><circle class="a38u83bdp wm-shadow"/><circle class="t794t5dsq wm-k"/><path class="gv67b73bs wm-k"/><path class="i2d2fqbto wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:sun-moon"} {...others} />);
}

export default Component;
