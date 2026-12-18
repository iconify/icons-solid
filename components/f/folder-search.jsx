import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s40xwybjy.css';
import '../../css/p/pv165b9hq.css';
import '../../css/l/lz-5ge2mf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s40xwybjy"/><path class="pv165b9hq"/><path class="lz-5ge2mf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-search"} {...others} />);
}

export default Component;
