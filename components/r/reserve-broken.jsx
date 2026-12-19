import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ig0qezqdg.css';
import '../../css/k/ka4h71ble.css';
import '../../css/e/eswtx4b2q.css';
import '../../css/b/bq4yjzble.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ig0qezqdg"/><path class="ka4h71ble"/><path class="eswtx4b2q"/><path class="bq4yjzble"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:reserve-broken"} {...others} />);
}

export default Component;
