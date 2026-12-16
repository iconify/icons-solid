import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o8ly6njlz.css';
import '../../css/l/l563efb1g.css';
import '../../css/o/oa597_b7y.css';
import '../../css/g/gwtoiybzl.css';
import '../../css/l/ls-6jvbvp.css';
import '../../css/e/esizemb-c.css';
import '../../css/n/nm99mhbft.css';
import '../../css/w/wn8w90fau.css';
import '../../css/z/zy6o8ob8l.css';
import '../../css/g/gxw71abrx.css';
import '../../css/m/m7w2jyq1r.css';
import '../../css/n/naxculb7k.css';
import '../../css/f/fwwx7hb6e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="o8ly6njlz wm-shadow"/><path class="l563efb1g wm-shadow"/><path class="oa597_b7y wm-a"/><path class="gwtoiybzl wm-a"/><path class="ls-6jvbvp wm-a"/><path class="esizemb-c wm-k"/><path class="nm99mhbft wm-k"/><path class="wm-k wn8w90fau"/><path class="wm-k zy6o8ob8l"/><path class="gxw71abrx wm-k"/><path class="m7w2jyq1r wm-k"/><path class="naxculb7k wm-k"/><path class="fwwx7hb6e wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:blinds"} {...others} />);
}

export default Component;
