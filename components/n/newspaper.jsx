import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/utma7hbgp.css';
import '../../css/y/yhcj1mb6p.css';
import '../../css/l/l0il6ubpj.css';
import '../../css/u/uhiw6vb7q.css';
import '../../css/s/sc1ebacob.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="utma7hbgp"/><path class="yhcj1mb6p"/><path class="l0il6ubpj"/><path class="uhiw6vb7q"/><path class="sc1ebacob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:newspaper"} {...others} />);
}

export default Component;
