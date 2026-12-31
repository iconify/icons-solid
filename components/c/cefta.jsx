import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/g/g_iyx94qa.css';
import '../../css/d/d2krxiy9s.css';
import '../../css/o/onap0ibjc.css';
import '../../css/c/ci2l5pbeu.css';
import '../../css/b/bha263bru.css';
import '../../css/o/onkywtb_t.css';
import '../../css/o/ouo_qob8s.css';
import '../../css/g/g1wcgdb0o.css';
import '../../css/w/w3crgvr1g.css';
import '../../css/t/t4cx-x01n.css';
import '../../css/k/krynbabdh.css';
import '../../css/f/f9nvjvb7l.css';
import '../../css/o/o_u071bev.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="g_iyx94qa"/><circle class="d2krxiy9s"/><circle class="onap0ibjc"/><circle class="ci2l5pbeu"/><circle class="bha263bru"/><path class="onkywtb_t"/><path class="ouo_qob8s"/><circle class="g1wcgdb0o"/><circle class="w3crgvr1g"/><circle class="t4cx-x01n"/><circle class="krynbabdh"/><circle class="f9nvjvb7l"/><path class="o_u071bev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:cefta"} {...others} />);
}

export default Component;
