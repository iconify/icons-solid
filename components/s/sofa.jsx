import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vfh49hb2d.css';
import '../../css/s/sm2v011bx.css';
import '../../css/o/o596nabfx.css';
import '../../css/e/e6210nbxo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vfh49hb2d"/><path class="sm2v011bx"/><path class="o596nabfx"/><path class="e6210nbxo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sofa"} {...others} />);
}

export default Component;
