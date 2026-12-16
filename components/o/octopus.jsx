import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/ssi3hzb8c.css';
import '../../css/z/za2cc1brv.css';
import '../../css/g/goo1cqbbu.css';
import '../../css/m/mwkpgx1cp.css';
import '../../css/r/rnf2vsbcb.css';
import '../../css/l/lm6_evbzs.css';
import '../../css/d/d1bt59pkk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ssi3hzb8c"/><path class="za2cc1brv"/><path class="goo1cqbbu wm-k"/><path class="mwkpgx1cp wm-a"/><path class="rnf2vsbcb"/><path class="lm6_evbzs"/><path class="d1bt59pkk wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:octopus"} {...others} />);
}

export default Component;
