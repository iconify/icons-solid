import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/da5fvjbsy.css';
import '../../css/x/xja9o_brc.css';
import '../../css/y/yw5qwpbaf.css';
import '../../css/d/dwdfnxbpj.css';
import '../../css/o/o-pvrcwet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="da5fvjbsy"/><path class="xja9o_brc"/><path class="yw5qwpbaf"/><path class="dwdfnxbpj"/><path class="o-pvrcwet"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:compass-drawing"} {...others} />);
}

export default Component;
