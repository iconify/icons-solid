import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ak5lk96eq.css';
import '../../css/q/qadeylqnb.css';
import '../../css/h/hwbs1645p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ak5lk96eq"/><circle class="qadeylqnb"/><path class="hwbs1645p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:packing-tape"} {...others} />);
}

export default Component;
