import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/wzjja3beh.css';
import '../../css/p/ppj7az8ko.css';
import '../../css/p/p89x2gbfy.css';
import '../../css/p/pwclsdbxb.css';
import '../../css/b/b9uzdpq6b.css';
import '../../css/q/qch1n6b3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="wzjja3beh"/><path class="ppj7az8ko"/><path class="p89x2gbfy"/></g><path class="pwclsdbxb"/><path class="b9uzdpq6b"/><path class="qch1n6b3a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buy-crypto-duotone"} {...others} />);
}

export default Component;
