import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qq5l1tbzd.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/geqqdr26k.css';
import '../../css/o/o73w3-f6f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qq5l1tbzd secondary"/><g class="dt0cm9dhy primary"><path class="geqqdr26k"/><path class="o73w3-f6f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:mysql-duo"} {...others} />);
}

export default Component;
