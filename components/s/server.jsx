import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nv21pmdrf.css';
import '../../css/f/fqzewobfn.css';
import '../../css/w/woku_ebjn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><rect class="nv21pmdrf"/><rect class="fqzewobfn"/><path class="woku_ebjn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:server"} {...others} />);
}

export default Component;
