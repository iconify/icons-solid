import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xp19s83tt.css';
import '../../css/w/w42m25myi.css';
import '../../css/i/i5gp5-b9u.css';
import '../../css/r/r55lx_xri.css';
import '../../css/k/k087plb9q.css';
import '../../css/n/nrj41zbas.css';
import '../../css/g/gwz5edbkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xp19s83tt"/><path class="w42m25myi"/><path class="i5gp5-b9u"/><path class="r55lx_xri"/><path class="k087plb9q"/><path class="xp19s83tt"/><path class="nrj41zbas"/><path class="gwz5edbkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:train-front-tunnel-duotone"} {...others} />);
}

export default Component;
