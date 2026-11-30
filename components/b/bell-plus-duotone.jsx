import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f3jyvvboa.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/g/gsl5knvuq.css';
import '../../css/x/x0wsovi5e.css';
import '../../css/l/le07nd5eu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f3jyvvboa"/><path class="cya2h9bxi"/><path class="gsl5knvuq"/><path class="x0wsovi5e"/><path class="le07nd5eu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bell-plus-duotone"} {...others} />);
}

export default Component;
