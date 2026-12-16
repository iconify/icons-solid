import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jzv7js8bh.css';
import '../../css/z/zyu0y51tu.css';
import '../../css/p/plklv0mwf.css';
import '../../css/t/tczd0nbus.css';
import '../../css/m/m251z7bgj.css';
import '../../css/v/vh-wcygqa.css';
import '../../css/e/eyw6eobco.css';
import '../../css/c/c92567b3r.css';
import '../../css/k/k3w1v6wgn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jzv7js8bh wm-shadow"/><path class="wm-shadow zyu0y51tu"/><path class="plklv0mwf"/><path class="tczd0nbus"/><path class="m251z7bgj"/><path class="vh-wcygqa"/><path class="eyw6eobco wm-shine"/><path class="c92567b3r wm-shine"/><path class="k3w1v6wgn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:trending-up-down"} {...others} />);
}

export default Component;
