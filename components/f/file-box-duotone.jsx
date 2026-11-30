import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b9n7egd0q.css';
import '../../css/l/lp7jj5bqv.css';
import '../../css/s/spsi1nb4p.css';
import '../../css/s/sg2s7dafu.css';
import '../../css/g/ghtd2xmim.css';
import '../../css/v/vv1_nsbpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b9n7egd0q"/><path class="lp7jj5bqv"/><path class="spsi1nb4p"/><path class="sg2s7dafu"/><path class="ghtd2xmim"/><path class="lp7jj5bqv"/><path class="vv1_nsbpd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-box-duotone"} {...others} />);
}

export default Component;
