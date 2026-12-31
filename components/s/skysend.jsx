import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i0nqmkxgs.css';
import '../../css/x/xe1k2i6qj.css';
import '../../css/v/vxb3yvb8t.css';
import '../../css/n/nl0znobow.css';
import '../../css/s/sfjgjpbkh.css';
import '../../css/t/t3tj9ybig.css';
import '../../css/g/gc2k-bcje.css';
import '../../css/f/fp83c8bzg.css';
import '../../css/w/wgo--ka4v.css';
import '../../css/s/siaynebpo.css';
import '../../css/f/fw_f-sbfx.css';
import '../../css/d/dwx6w77ll.css';
import '../../css/r/r7kg5xg1i.css';
import '../../css/c/csl_-ssii.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="i0nqmkxgs"/><path class="xe1k2i6qj"/><path class="vxb3yvb8t"/><path class="nl0znobow"/><path class="sfjgjpbkh"/><path class="t3tj9ybig"/><path class="gc2k-bcje"/><circle class="fp83c8bzg"/><path class="wgo--ka4v"/><path class="siaynebpo"/><path class="fw_f-sbfx"/><path class="dwx6w77ll"/><path class="r7kg5xg1i"/><path class="csl_-ssii"/><circle class="fp83c8bzg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:skysend"} {...others} />);
}

export default Component;
