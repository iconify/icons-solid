import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s68xbstxf.css';
import '../../css/k/k1941-w7m.css';
import '../../css/p/paci1yocx.css';
import '../../css/f/fxm8_spjx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s68xbstxf"/><path class="k1941-w7m"/><path class="paci1yocx"/><path class="fxm8_spjx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-search"} {...others} />);
}

export default Component;
