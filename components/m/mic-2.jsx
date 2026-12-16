import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iir0nacll.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/g/gsfs-5b8e.css';
import '../../css/g/gk-qtwdqn.css';
import '../../css/l/ls6855bpv.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uu_ti_bzd.css';
import '../../css/p/p480nybag.css';
import '../../css/u/uima5ubef.css';
import '../../css/x/x0e9q4bew.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVGj5JgidSJ" class="iir0nacll"/></defs><g class="t_2lkqbxb"><path class="gsfs-5b8e wm-shadow"/><path class="gk-qtwdqn"/><path class="ls6855bpv"/><use href="#SVGj5JgidSJ" class="d2kvgvbvc"/><path class="uu_ti_bzd"/><use href="#SVGj5JgidSJ" class="d2kvgvbvc"/><path class="p480nybag"/><path class="uima5ubef wm-shine"/><path class="wm-deco x0e9q4bew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:mic-2"} {...others} />);
}

export default Component;
