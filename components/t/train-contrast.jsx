import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/we-7g7bip.css';
import '../../css/w/wklr2utvg.css';
import '../../css/z/z18g1ukwh.css';
import '../../css/f/f_i_85b3x.css';
import '../../css/o/o8jihwb_j.css';
import '../../css/h/hdg8c-b6t.css';
import '../../css/w/wra91gbzl.css';
import '../../css/r/risia4bxl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="we-7g7bip"/><path class="wklr2utvg"/><path class="z18g1ukwh"/><path class="f_i_85b3x"/><path class="o8jihwb_j"/><path class="hdg8c-b6t"/><path class="wra91gbzl"/><path class="risia4bxl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:train-contrast"} {...others} />);
}

export default Component;
