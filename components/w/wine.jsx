import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w1gmjzm0t.css';
import '../../css/l/lp076tb3c.css';
import '../../css/r/rxjk_lb8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w1gmjzm0t"/><path class="lp076tb3c"/><path class="rxjk_lb8b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wine"} {...others} />);
}

export default Component;
