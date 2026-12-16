import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/aloa_lbdu.css';
import '../../css/x/x3jq_sbxw.css';
import '../../css/e/ezvt5es_o.css';
import '../../css/z/z9354zbik.css';
import '../../css/d/dux1xfbwa.css';
import '../../css/c/co1q3vbwe.css';
import '../../css/z/z2m9uobxa.css';
import '../../css/y/yz9dnw59h.css';
import '../../css/g/gqkihes9r.css';
import '../../css/s/sczkabb1g.css';
import '../../css/n/nsmjluyqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="aloa_lbdu wm-a"/><path class="wm-a x3jq_sbxw"/><path class="ezvt5es_o wm-a"/><path class="wm-k z9354zbik"/><path class="dux1xfbwa wm-k"/><path class="co1q3vbwe wm-k"/><path class="wm-shine z2m9uobxa"/><path class="wm-a yz9dnw59h"/><path class="gqkihes9r wm-a"/><path class="sczkabb1g wm-a"/><path class="nsmjluyqu wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:cable-car"} {...others} />);
}

export default Component;
