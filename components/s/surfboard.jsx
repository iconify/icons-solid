import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/r/rar-axbjq.css';
import '../../css/i/ixxc6nbxs.css';
import '../../css/r/r398crbay.css';
import '../../css/f/fzp-v7b3n.css';
import '../../css/s/shilnfbvj.css';
import '../../css/a/ang8pkbsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="rar-axbjq wm-shadow"/><path class="ixxc6nbxs"/><path class="r398crbay"/><path class="fzp-v7b3n"/><path class="shilnfbvj wm-deco"/><path class="ang8pkbsr wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:surfboard"} {...others} />);
}

export default Component;
