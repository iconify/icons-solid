import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/neat-ebqe.css';
import '../../css/t/tvo4jqbvm.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/f/fbas2enip.css';
import '../../css/l/l3g10cbat.css';
import '../../css/s/s3995292q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="neat-ebqe"/><path class="tvo4jqbvm"/><path class="to9rd8bqg"/><path class="fbas2enip"/><path class="l3g10cbat"/><path class="s3995292q"/><path class="tvo4jqbvm"/><path class="to9rd8bqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clipboard-clock-duotone"} {...others} />);
}

export default Component;
