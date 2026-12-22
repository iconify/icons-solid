import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s6kybirzx.css';
import '../../css/r/rzcskettu.css';
import '../../css/v/v3b6nzr8i.css';
import '../../css/r/r1rybqp6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s6kybirzx"/><path class="rzcskettu"/><path class="v3b6nzr8i"/><path class="r1rybqp6g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-cog"} {...others} />);
}

export default Component;
