import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fjs9-4b-e.css';
import '../../css/s/sdwhwsn6i.css';
import '../../css/v/vvoa_actd.css';
import '../../css/o/ok9ioqb8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fjs9-4b-e"/><path class="sdwhwsn6i"/><path class="vvoa_actd"/><path class="ok9ioqb8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:swap"} {...others} />);
}

export default Component;
