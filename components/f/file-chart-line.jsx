import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qmgck20fu.css';
import '../../css/u/uzdl_1bxw.css';
import '../../css/g/gvunfcbkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qmgck20fu"/><path class="uzdl_1bxw"/><path class="gvunfcbkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-chart-line"} {...others} />);
}

export default Component;
