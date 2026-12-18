import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n59e5l-ml.css';
import '../../css/x/xeklky4sv.css';
import '../../css/o/onx9lebhf.css';
import '../../css/q/q3ql0fk_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="4.75"/><path class="n59e5l-ml"/><rect class="xeklky4sv"/><path class="onx9lebhf"/><line x1="9" x2="15" y1="16.25" y2="16.25"/><line x1="12" x2="12" y1="18.5" y2="19.75"/><path class="q3ql0fk_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spark-plug"} {...others} />);
}

export default Component;
