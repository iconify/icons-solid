import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.v6d8c2xyn {
  fill: currentColor;
  d: path("M2.786 8.107C4.936 3.02 10.804.639 15.892 2.788s7.469 8.016 5.32 13.104s-8.016 7.469-13.104 5.32S.637 13.195 2.786 8.107m8.794 1.006A2.5 2.5 0 0 0 7 10.5v3a2.5 2.5 0 0 0 4.58 1.387l1-1.5a2.5 2.5 0 0 0 0-2.774ZM17 15V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0");
}
</style><path class="v6d8c2xyn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:circle-skip-forward-fill-round"} {...others} />);
}

export default Component;
