import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/a8a_hjb6r.css';
import '../../css/c/c7haunbew.css';
import '../../css/a/antffvb_f.css';
import '../../css/l/lm2v9y-tf.css';
import '../../css/l/l_me7yomh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="a8a_hjb6r wm-shadow"/><path class="c7haunbew wm-shadow"/><path class="antffvb_f"/><path class="lm2v9y-tf"/><path class="l_me7yomh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:martini"} {...others} />);
}

export default Component;
