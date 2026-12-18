import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hefvfybvz.css';
import '../../css/m/mpe9qrbmi.css';
import '../../css/e/e429pbbec.css';
import '../../css/w/wzd57zbqm.css';
import '../../css/f/fq6jgdccl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hefvfybvz"/><path class="mpe9qrbmi"/><path class="e429pbbec"/><path class="wzd57zbqm"/><path class="fq6jgdccl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:scanner-barcode"} {...others} />);
}

export default Component;
