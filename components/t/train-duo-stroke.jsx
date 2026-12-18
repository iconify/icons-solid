import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c1iwj7bfe.css';
import '../../css/f/f_i_85b3x.css';
import '../../css/o/o8jihwb_j.css';
import '../../css/h/hdg8c-b6t.css';
import '../../css/w/wra91gbzl.css';
import '../../css/n/nx-c3v3lv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c1iwj7bfe"/><path class="f_i_85b3x"/><path class="o8jihwb_j"/><path class="hdg8c-b6t"/><path class="wra91gbzl"/><path class="nx-c3v3lv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:train-duo-stroke"} {...others} />);
}

export default Component;
