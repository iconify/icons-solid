import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tgk6xsn-a.css';
import '../../css/u/uxk3bcbxt.css';
import '../../css/w/w7-zfdcjj.css';
import '../../css/g/gzvk8k5xy.css';
import '../../css/a/azsk5kbgs.css';
import '../../css/z/z1gp_hbpk.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="tgk6xsn-a"/><path class="uxk3bcbxt"/><path class="w7-zfdcjj"/><g transform="translate(256 256)scale(1.42222)"><circle class="gzvk8k5xy"/><g id="SVGuFjNScNY"><path class="azsk5kbgs"/><path class="z1gp_hbpk"/></g><use width="100%" height="100%" href="#SVGuFjNScNY" transform="rotate(72)"/><use width="100%" height="100%" href="#SVGuFjNScNY" transform="rotate(144)"/><use width="100%" height="100%" href="#SVGuFjNScNY" transform="rotate(-144)"/><use width="100%" height="100%" href="#SVGuFjNScNY" transform="rotate(-72)"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:et-1x1"} {...others} />);
}

export default Component;
