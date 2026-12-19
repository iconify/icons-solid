import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/v/v6cj2frrm.css';
import '../../css/j/j5zvzo6ee.css';
import '../../css/s/sw3uv3bzf.css';
import '../../css/a/asbj53gzo.css';
import '../../css/v/v2cmpqgbf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="v6cj2frrm"/><path class="j5zvzo6ee"/><path class="sw3uv3bzf"/><path class="asbj53gzo"/></g><path class="v2cmpqgbf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bucket-square-twotone"} {...others} />);
}

export default Component;
