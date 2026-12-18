import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wznbd078h.css';
import '../../css/r/r2fjqpjtk.css';
import '../../css/y/yzxc2550h.css';
import '../../css/d/dmqo3bkju.css';
import '../../css/l/ltyy-acjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wznbd078h"/><path class="r2fjqpjtk"/><path class="yzxc2550h"/><path class="dmqo3bkju"/><path class="ltyy-acjk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-fork"} {...others} />);
}

export default Component;
