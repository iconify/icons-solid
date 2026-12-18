import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/btua857bl.css';
import '../../css/g/g38jmdb2i.css';
import '../../css/z/zrc5ld2ul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="btua857bl"/><circle class="g38jmdb2i"/><path class="zrc5ld2ul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:route"} {...others} />);
}

export default Component;
