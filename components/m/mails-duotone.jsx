import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mdjo0mb2t.css';
import '../../css/f/f0ibao7yj.css';
import '../../css/k/k9-y07bvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mdjo0mb2t"/><path class="f0ibao7yj"/><path class="k9-y07bvj"/><path class="mdjo0mb2t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mails-duotone"} {...others} />);
}

export default Component;
