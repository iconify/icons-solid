import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s3nnqnbaz.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rqz0-klxb.css';
import '../../css/e/evukybc1p.css';
import '../../css/o/ol7jnsbqf.css';
import '../../css/q/qnmufby7n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s3nnqnbaz secondary"/><g class="dt0cm9dhy primary"><path class="rqz0-klxb"/><path class="evukybc1p"/><path class="ol7jnsbqf"/><path class="qnmufby7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:outlet-type-j-duo"} {...others} />);
}

export default Component;
