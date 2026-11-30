import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d1ynwv3fo.css';
import '../../css/f/f2vh026ub.css';
import '../../css/s/sfjortb-o.css';
import '../../css/r/r1f1s9nql.css';
import '../../css/l/laoa0cbxi.css';
import '../../css/g/gnpj2gcot.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d1ynwv3fo"/><path class="f2vh026ub"/><path class="sfjortb-o"/><path class="r1f1s9nql"/><path class="laoa0cbxi"/><path class="gnpj2gcot"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:church-duotone"} {...others} />);
}

export default Component;
