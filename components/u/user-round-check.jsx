import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/u/u58efx_7w.css';
import '../../css/d/da15j-t3s.css';
import '../../css/i/ioicqtbpj.css';
import '../../css/u/u54gk2ril.css';
import '../../css/y/ym90j4b9x.css';
import '../../css/f/fhe58nbrc.css';
import '../../css/s/sxr41sbre.css';
import '../../css/q/qqflh4buq.css';
import '../../css/t/t964pliwg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="u58efx_7w wm-shadow"/><path class="da15j-t3s"/><path class="ioicqtbpj"/><path class="u54gk2ril"/><path class="wm-shine ym90j4b9x"/><path class="fhe58nbrc wm-s"/><path class="sxr41sbre wm-s"/><path class="qqflh4buq wm-s"/><path class="t964pliwg wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:user-round-check"} {...others} />);
}

export default Component;
