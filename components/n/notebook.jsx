import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o73zni5xg.css';
import '../../css/j/jle-35tdx.css';
import '../../css/p/p-yo8i_dl.css';
import '../../css/b/brs-u8ulo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o73zni5xg"/><path class="jle-35tdx"/><path class="p-yo8i_dl"/><path class="brs-u8ulo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:notebook"} {...others} />);
}

export default Component;
