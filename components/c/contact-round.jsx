import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/prseq_bsa.css';
import '../../css/t/toaluovbl.css';
import '../../css/e/eh98rqbag.css';
import '../../css/f/fci0qxovn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="prseq_bsa"/><path class="toaluovbl"/><path class="eh98rqbag"/><path class="fci0qxovn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:contact-round"} {...others} />);
}

export default Component;
