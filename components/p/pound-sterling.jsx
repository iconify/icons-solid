import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v7etadc2i.css';
import '../../css/k/krsxrxd7r.css';
import '../../css/k/kzij0wbqp.css';
import '../../css/s/svmhkabrd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="v7etadc2i"/><path class="krsxrxd7r"/><path class="kzij0wbqp"/><path class="svmhkabrd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:pound-sterling"} {...others} />);
}

export default Component;
