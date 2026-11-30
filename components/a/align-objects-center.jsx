import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x64w0obso.css';
import '../../css/l/lnr7lqbcg.css';
import '../../css/s/stdfjj3wr.css';
import '../../css/n/n4drtnbcu.css';
import '../../css/n/n50_7sbat.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x64w0obso"/><path class="lnr7lqbcg"/><path class="stdfjj3wr"/><path class="n4drtnbcu"/><path class="n50_7sbat"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-objects-center"} {...others} />);
}

export default Component;
