import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sa_ppxb3l.css';
import '../../css/x/xfyn5abtl.css';
import '../../css/h/h36tkybqn.css';
import '../../css/d/dvc5zpbfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sa_ppxb3l"/><path class="xfyn5abtl"/><path class="h36tkybqn"/><path class="dvc5zpbfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-disable-twotone"} {...others} />);
}

export default Component;
