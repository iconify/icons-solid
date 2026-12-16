import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/adqp00bqm.css';
import '../../css/e/e2obalblz.css';
import '../../css/s/snkjx2b0z.css';
import '../../css/l/lo3onxb7k.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="adqp00bqm"/><path class="e2obalblz"/><path class="snkjx2b0z wm-k"/><path class="lo3onxb7k wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bike"} {...others} />);
}

export default Component;
