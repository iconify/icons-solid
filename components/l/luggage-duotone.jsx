import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/td7pcobph.css';
import '../../css/g/gk3_nu8an.css';
import '../../css/w/w47-mzbio.css';
import '../../css/q/qsy9cyblc.css';
import '../../css/b/bzxdwgb7r.css';
import '../../css/n/nuugr4b2c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="td7pcobph"/><path class="gk3_nu8an"/><path class="w47-mzbio"/><path class="qsy9cyblc"/><path class="bzxdwgb7r"/><path class="nuugr4b2c"/><path class="gk3_nu8an"/><path class="w47-mzbio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:luggage-duotone"} {...others} />);
}

export default Component;
