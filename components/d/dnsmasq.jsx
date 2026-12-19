import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/anxt6zb1k.css';
import '../../css/g/g9uk_obxj.css';
import '../../css/e/e4op5v7su.css';
import '../../css/a/a6qntjvwm.css';
import '../../css/s/stui2mbih.css';
import '../../css/p/prrnmkbri.css';

const viewBox = {"width":512,"height":512};
const content = `<filter id="SVGXuWUlbPJ" width="1.459" height="1.434" x="-.278" y="-.299"><feGaussianBlur stdDeviation="18.1"/></filter><path filter="url(#SVGXuWUlbPJ)" class="anxt6zb1k"/><path class="g9uk_obxj"/><path class="e4op5v7su"/><linearGradient id="SVGaA9NPeYl" x1="198.7" x2="215.9" y1="28.3" y2="328.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="a6qntjvwm"/><stop offset="1" class="stui2mbih"/></linearGradient><path fill="url(#SVGaA9NPeYl)" class="prrnmkbri"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:dnsmasq"} {...others} />);
}

export default Component;
